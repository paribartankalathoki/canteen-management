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

/**
 * <<Description Here>>
 * @author Acer
 * @version 
 * @since , Apr 6, 2022
 */
public class OrderUpdateDto extends OrderCreateDto {
  
  protected Long id;

  public Long getId() {
      return id;
  }

  public void setId(Long id) {
      this.id = id;
  }


}
