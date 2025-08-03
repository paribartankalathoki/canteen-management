package com.aadiminnovation.canteen.order.entity;

import com.aadiminnovation.canteen.core.entity.BaseEntity;
import com.aadiminnovation.canteen.core.enums.Status;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import javax.persistence.Entity;
import java.io.Serializable;
import java.math.BigDecimal;

/**
 * @Author: Paribartan Kalathoki
 * Created On:- Mar 15, 2022
 */

@Data
@Entity
@NoArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class Orderplaced extends BaseEntity<Long> implements Serializable {
    private String remarks;
    private Long foodId;
    private Long requestedBy;
    private Status status;
    private BigDecimal pricePerAmount;
    private int quantity;
}
