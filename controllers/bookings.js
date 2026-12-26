const Listing = require("../models/listing");
const Booking = require("../models/booking");

module.exports.createBooking = async (req, res) => {
  let { id } = req.params;
  let { checkIn, checkOut, guestCount } = req.body.booking;
  let listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing does not exist!");
    return res.redirect("/listings");
  }

  if (listing.owner.equals(req.user._id)) {
    req.flash("error", "You cannot book your own listing!");
    return res.redirect(`/listings/${id}`);
  }

  let newCheckIn = new Date(checkIn);
  let newCheckOut = new Date(checkOut);
  newCheckIn.setHours(0, 0, 0, 0);
  newCheckOut.setHours(0, 0, 0, 0);

  let today = new Date();
  today.setHours(0, 0, 0, 0);

  if (newCheckIn < today) {
    req.flash("error", "Check-in date cannot be in the past");
    return res.redirect(`/listings/${id}`);
  }

  if (newCheckOut <= newCheckIn) {
    req.flash("error", "Check-out date must be after check-in");
    return res.redirect(`/listings/${id}`);
  }

  let booking = await Booking.findOne({
    listing: listing._id,
    status: "confirmed",
    checkIn: { $lt: newCheckOut },
    checkOut: { $gt: newCheckIn },
  });

  if (booking) {
    req.flash("error", "Selected dates are already booked");
    return res.redirect(`/listings/${id}`);
  }

  let nights = Math.round((newCheckOut - newCheckIn) / (1000 * 60 * 60 * 24));
  let baseAmount = nights * listing.price;
  let gst = Math.round(baseAmount * 0.18);
  let totalPrice = baseAmount + gst;

  let newBooking = new Booking({
    listing: listing._id,
    guest: req.user._id,
    checkIn: newCheckIn,
    checkOut: newCheckOut,
    guestCount,
    totalPrice,
  });

  await newBooking.save();
  req.flash("success", `New Booking done for ${nights} nights`);
  res.redirect("/bookings");
};

module.exports.myBookings = async (req, res) => {
  let guestBookings = await Booking.find({ guest: req.user._id })
    .populate("listing")
    .sort({
      createdAt: -1,
    });

  let ownedListing = await Listing.find({ owner: req.user._id });
  let ownedListingIds = ownedListing.map((listing) => listing._id);

  let hostBookings = await Booking.find({ listing: { $in: ownedListingIds } })
    .populate("listing")
    .populate("guest")
    .sort({
      createdAt: -1,
    });

  res.render("bookings/index.ejs", { guestBookings, hostBookings });
};

module.exports.cancelBooking = async (req, res) => {
  let booking = await Booking.findById(req.params.bookingId).populate(
    "listing",
  );

  if (!booking) {
    req.flash("error", "Booking does not exist!");
    return res.redirect("/bookings");
  }

  if (!(
    booking.guest.equals(req.user._id) ||
    (booking.listing && booking.listing.owner.equals(req.user._id))
  )) {
    req.flash("error", "You do not have permission to cancel this booking");
    return res.redirect("/bookings");
  }

  booking.status = "cancelled";
  await booking.save();

  req.flash("success", "Booking cancelled successfully");
  res.redirect("/bookings");
};
