export const OPEN_BOOKING_ENQUIRY_EVENT = "open-booking-enquiry";

export function openBookingEnquiry() {
  window.dispatchEvent(new Event(OPEN_BOOKING_ENQUIRY_EVENT));
}
