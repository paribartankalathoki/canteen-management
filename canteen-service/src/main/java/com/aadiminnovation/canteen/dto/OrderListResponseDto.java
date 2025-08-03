/*************************************************************************
 * 
 * AADIM INNOVATION CONFIDENTIAL __________________
 *
 * All Rights Reserved.
 * 
 * NOTICE: All information contained here in is, and remains the property of Aadim Innovation and
 * its suppliers, if any. The intellectual and technical concepts contained here in are proprietary
 * to Aadim Innovation. Dissemination of this information or reproduction of this material is
 * strictly forbidden unless prior written permission is obtained from Aadim Innovation.
 * 
 */
package com.aadiminnovation.canteen.dto;

import java.util.List;

/**
 * <<Description Here>>
 * 
 * @author Acer
 * @version
 * @since , Apr 6, 2022
 */
public class OrderListResponseDto {

  private List<OrderResponseDto> orders;
//  private Long total;
  private Long orderId;

  public void setOrders(List<OrderResponseDto> orders) {
    this.orders = orders;
  }
  
  public List<OrderResponseDto> getOrders() {
    return orders;
}

//  public Long getTotal() {
//    return total;
//  }
//
//  public void setTotal(Long total) {
//    this.total = total;
//  }

  public Long getOrderId() {
    return orderId;
  }

  public void setOrderId(Long orderId) {
    this.orderId = orderId;
  }



}


