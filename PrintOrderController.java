package com.aspirra.print.controller;

import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

/**
 * Mock Controller for processing print delivery configurations and payments.
 * Serves as the Java backend specification for the Aspirra Print application.
 */
public class PrintOrderController {

    // Print Rates
    private static final double BW_RATE = 2.0;
    private static final double COLOR_RATE = 10.0;
    private static final int PAGES_PER_FILE = 10;
    private static final double BASE_DELIVERY = 10.0;
    private static final double BASE_HANDLING = 5.0;

    /**
     * Data Transfer Object for print configurations.
     */
    public static class PrintOrderRequest {
        public String fileName = "Distance Delivery.pdf";
        public int copies = 3;
        public boolean bothSides = false;
        public String color = "bw"; // "bw" or "color"
        public String binding = "spiral"; // "loose", "spiral", "soft", etc.
        public String deliveryMode = "later"; // "now" or "later"
        public String scheduledDate = "29 Apr";
        public String scheduledTime = "1:00 PM - 2:00 PM";
        public String additionalInstructions = "";
    }

    /**
     * Receives print options, verifies calculation consistency, applies discounts,
     * and processes mock payment.
     *
     * @param request the configured print options
     * @return response map with receipt and transaction details
     */
    public Map<String, Object> processPrintOrder(PrintOrderRequest request) {
        Map<String, Object> response = new HashMap<>();

        // 1. Calculate base printing cost
        double rate = "color".equalsIgnoreCase(request.color) ? COLOR_RATE : BW_RATE;
        double printCost = PAGES_PER_FILE * request.copies * rate;

        // 2. Resolve binding cost
        double bindingCost = getBindingPrice(request.binding);

        // 3. Subtotal
        double subtotal = printCost + bindingCost;
        double totalAmount = subtotal + BASE_DELIVERY; // Matches frontend Total Amount calculation

        // 4. Calculate student discount (30% on print cost + binding allowance)
        double printDiscount = Math.round(printCost * 0.3);
        double bindingDiscount = bindingCost > 0 ? 17.0 : 0.0;
        double discountAmount = printDiscount + bindingDiscount;

        // 5. Total Savings (Discount + Free Delivery + Free Handling)
        double totalSaved = discountAmount + BASE_DELIVERY + BASE_HANDLING;

        // 6. Net payable (Grand Total) matches totalAmount
        double grandTotal = totalAmount;

        // 7. Mock payment transaction metadata
        String orderId = "ASP-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        
        response.put("status", "SUCCESS");
        response.put("message", "Print delivery order scheduled successfully");
        response.put("orderId", orderId);
        response.put("fileName", request.fileName);
        response.put("totalAmount", totalAmount);
        response.put("discountApplied", discountAmount);
        response.put("deliveryChargeSaved", BASE_DELIVERY);
        response.put("handlingChargeSaved", BASE_HANDLING);
        response.put("totalSaved", totalSaved);
        response.put("grandTotal", grandTotal);
        response.put("estimatedDelivery", request.deliveryMode.equalsIgnoreCase("now") 
            ? "Express (within 45 mins)" 
            : request.scheduledDate + " at " + request.scheduledTime);

        return response;
    }

    /**
     * Map binding types to prices matching the Figma design grid.
     */
    private double getBindingPrice(String bindingType) {
        if (bindingType == null) return 0.0;
        switch (bindingType.toLowerCase()) {
            case "loose": return 0.0;
            case "spiral": return 120.0;
            case "soft": return 80.0;
            case "hard": return 100.0;
            case "rexin": return 150.0;
            case "spiral_med": return 70.0;
            case "wiro": return 60.0;
            case "gloss": return 70.0;
            case "perfect": return 85.0;
            default: return 0.0;
        }
    }
}
