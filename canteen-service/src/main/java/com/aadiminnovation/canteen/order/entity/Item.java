package com.aadiminnovation.canteen.order.entity;

import com.aadiminnovation.canteen.core.entity.BaseEntity;
import com.aadiminnovation.canteen.core.enums.Status;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.EnumType;
import javax.persistence.Enumerated;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Table;

import java.io.Serializable;
import java.math.BigDecimal;


/**
 * @Author: Paribartan Kalathoki
 * Created On:- Mar 15, 2022
 */

@Data
@Entity
@Table(name = "item")
@NoArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class Item extends BaseEntity<Long> implements Serializable {
	
    private String name;
    
    @Enumerated(EnumType.STRING)
    private Status status;
    
    public String getName() {
      return name;
    }

    public void setName(String name) {
      this.name = name;
    }

    public Status getStatus() {
      return status;
    }

    public void setStatus(Status status) {
      this.status = status;
    }

    public BigDecimal getPrice() {
      return price;
    }

    public void setPrice(BigDecimal price) {
      this.price = price;
    }

    public byte[] getImage() {
      return image;
    }

    public void setImage(byte[] image) {
      this.image = image;
    }

    private BigDecimal price;
    
    @Column(name = "image", length = 1000)
	private byte[] image;

    
}
