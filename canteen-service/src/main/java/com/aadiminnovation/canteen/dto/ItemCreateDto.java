package com.aadiminnovation.canteen.dto;


import java.math.BigDecimal;
import javax.persistence.EnumType;
import javax.persistence.Enumerated;
import com.aadiminnovation.canteen.core.enums.Status;

public class ItemCreateDto {

  protected String name;

  protected Status status;
  
  protected BigDecimal price;
  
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

  protected byte[] image;


}
