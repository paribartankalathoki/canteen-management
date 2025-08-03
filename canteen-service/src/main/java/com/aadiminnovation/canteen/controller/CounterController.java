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
package com.aadiminnovation.canteen.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.aadiminnovation.canteen.dto.CanteenCounterDto;
import com.aadiminnovation.canteen.service.CounterService;

/**
 * <<Description Here>>
 * @author Acer
 * @version 
 * @since , May 5, 2022
 */
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/v1/counter")

public class CounterController {

  @Autowired
  public CounterService counterService;
  
  @GetMapping
  public CanteenCounterDto getCounter() {
    return counterService.countAllItemsAndOrder();
    
  }
}
