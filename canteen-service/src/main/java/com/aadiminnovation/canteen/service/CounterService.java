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
package com.aadiminnovation.canteen.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.aadiminnovation.canteen.dto.CanteenCounterDto;
import com.aadiminnovation.canteen.repository.ItemRepository;
import com.aadiminnovation.canteen.repository.OrderRepository;

/**
 * <<Description Here>>
 * @author Acer
 * @version 
 * @since , May 5, 2022
 */

@Service
public class CounterService {
  
  @Autowired
  private OrderRepository orderRepository;
  
  @Autowired
  private ItemRepository itemRepository;

  /**
   *<<Add description here>>
   * @return
   * @author
   * @since , Modified In: @version, By @author
   */
  public CanteenCounterDto countAllItemsAndOrder() {
    CanteenCounterDto counterDto = new CanteenCounterDto();
    
    long todaysOrder = orderRepository.count();
    long totalItems = itemRepository.count();
    
    counterDto.setTodayOrders(todaysOrder);
    counterDto.setTotalItems(totalItems);
    
    return counterDto;
  }

}
