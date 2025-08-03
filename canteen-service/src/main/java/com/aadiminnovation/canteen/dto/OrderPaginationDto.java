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

import java.util.List;

/**
 * <<Description Here>>
 * @author Acer
 * @version 
 * @since , May 16, 2022
 */
public class OrderPaginationDto {
  private List<OrderResponseDto> orders;
  private Long total;
  private int size;
  private int pageNumber;
  private Long numberOfElements;
  private int totalPages;
  
  public Long getTotal() {
    return total;
  }

  public void setTotal(Long total) {
    this.total = total;
  }
  
  public List<OrderResponseDto> getOrders() {
    return orders;
  }
  public void setOrders(List<OrderResponseDto> orders) {
    this.orders = orders;
  }
  public int getSize() {
    return size;
  }
  public void setSize(int size) {
    this.size = size;
  }
  public int getPageNumber() {
    return pageNumber;
  }
  public void setPageNumber(int pageNumber) {
    this.pageNumber = pageNumber;
  }
  public Long getNumberOfElements() {
    return numberOfElements;
  }
  public void setNumberOfElements(Long numberOfElements) {
    this.numberOfElements = numberOfElements;
  }
  public int getTotalPages() {
    return totalPages;
  }
  public void setTotalPages(int totalPages) {
    this.totalPages = totalPages;
  }
  /**
   *<<Add description here>>
   * @param totalRecords
   * @author
   * @since , Modified In: @version, By @author
   */


}
