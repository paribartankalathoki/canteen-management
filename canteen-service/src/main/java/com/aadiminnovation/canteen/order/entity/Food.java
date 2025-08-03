package com.aadiminnovation.canteen.order.entity;

import com.aadiminnovation.canteen.core.entity.BaseEntity;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import javax.persistence.Entity;
import java.io.Serializable;

/**
 * @Author: Paribartan Kalathoki
 * Created On:- Mar 15, 2022
 */

@Data
@Entity
@NoArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class Food extends BaseEntity<Long> implements Serializable {
    private Long foodId;
    private Long itemId;
    private String image;
    private String video;
    private int quantity;
}
