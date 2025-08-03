package com.aadiminnovation.canteen.core.enums;
/**
 * @Author: Paribartan Kalathoki
 * Created On:- Mar 15, 2022
 */

public enum Status {
    PENDING("Pending"), CANCELLED("Cancelled"), COMPLETED("Completed"),
    COOKED("Cooked"), AVAILABLE("Available");

    private final String value;

    Status(String value) {
        this.value = value;
    }

    @Override
    public String toString() {
        return value;
    }
}
