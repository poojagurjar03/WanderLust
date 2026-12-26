const express = require("express");
const router = express.Router({ mergeParams: true });
const bookingRouter = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, validateBooking } = require("../middleware.js");
const bookingController = require("../controllers/bookings.js");

router.post(
  "/",
  isLoggedIn,
  validateBooking,
  wrapAsync(bookingController.createBooking),
);

bookingRouter.get("/", isLoggedIn, wrapAsync(bookingController.myBookings));

bookingRouter.patch(
  "/:bookingId/cancel",
  isLoggedIn,
  wrapAsync(bookingController.cancelBooking),
);

module.exports = { listingBookingRouter: router, bookingRouter };
