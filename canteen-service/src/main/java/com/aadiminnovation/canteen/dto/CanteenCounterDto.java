/*************************************************************************
 * 
 * AADIM INNOVATION CONFIDENTIAL
 * __________________                                                                                          
 *
 *  All Rights Reserved.
 * 
 * NOTICE:  All information contained here in is, and remains
 * the property of Aadim Innovation and its suppliers,
 * if any.  The intellectual and technical concepts contained
 * here in are proprietary to Aadim Innovation. Dissemination of this
 * information or reproduction of this material is strictly forbidden unless
 * prior written permission is obtained from Aadim Innovation.
 * 
 */
package com.aadiminnovation.canteen.dto;

import lombok.Data;

/**
 * <<Description Here>>
 * @author Acer
 * @version 
 * @since , May 5, 2022
 */

@Data
public class CanteenCounterDto {
  private long todayOrders;
  
  private long totalItems;

  /**
   * @return the todayOrders
   */
  public long getTodayOrders() {
    return todayOrders;
  }

  /**
   * @param todayOrders the todayOrders to set
   */
  public void setTodayOrders(long todayOrders) {
    this.todayOrders = todayOrders;
  }

  /**
   * @return the totalItems
   */
  public long getTotalItems() {
    return totalItems;
  }

  /**
   * @param totalItems2 the totalItems to set
   */
  public void setTotalItems(long totalItems2) {
    this.totalItems = totalItems2;
  }

}
