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
package com.aadiminnovation.canteen.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import com.aadiminnovation.canteen.dto.CanteenCounterDto;
import com.aadiminnovation.canteen.dto.OrderCreateDto;
import com.aadiminnovation.canteen.dto.OrderListResponseDto;
import com.aadiminnovation.canteen.dto.OrderPaginationDto;
import com.aadiminnovation.canteen.dto.OrderResponseDto;
import com.aadiminnovation.canteen.dto.OrderUpdateDto;
import com.aadiminnovation.canteen.order.entity.Orders;
import com.aadiminnovation.canteen.service.OrderService;

/**
 * <<Description Here>>
 * 
 * @author Anita Khadka
 * @version
 * @since V1.0.0, Apr 6, 2022
 */
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/v1/orders")

public class OrderController {

  @Autowired
  private OrderService orderService;

  @PostMapping
  @ResponseStatus(code = HttpStatus.CREATED)
  public OrderResponseDto addOrder(@RequestBody OrderCreateDto request) {
    return orderService.addOrder(request);
  }

  @PutMapping("/{id}")
  @ResponseStatus(code = HttpStatus.OK)
  public Orders update(@PathVariable Long id, @RequestBody OrderUpdateDto request) {
    return orderService.update(id, request);
  }
  
  @PostMapping("/orderitem")
  @ResponseStatus(code = HttpStatus.CREATED)
  public OrderListResponseDto saveOrders(@RequestBody List<Orders> request) {
      return orderService.savedOrders(request);
  }
 

  @GetMapping("/getall")
  @ResponseStatus(code = HttpStatus.OK)
  public OrderListResponseDto getAll() {
    return orderService.getAll();
  }

  @GetMapping("/{id}")
  @ResponseStatus(code = HttpStatus.OK)
  public OrderResponseDto get(@PathVariable Long id) {
    return orderService.get(id);
  }

  @DeleteMapping("/delete/{id}")
  @ResponseStatus(code = HttpStatus.NO_CONTENT)
  public void delete(@PathVariable Long id) {
    orderService.delete(id);
  }
  
  @GetMapping("/getbyorderid/{orderId}")
  @ResponseStatus(code = HttpStatus.OK)
  public OrderListResponseDto getOrder(@PathVariable Long orderId) {
	  return orderService.getOrderId(orderId);
  }

  //pagination work done here 
  @GetMapping
  @ResponseStatus(code = HttpStatus.OK)
  public OrderPaginationDto getPaginatedOrders(@RequestParam int page, @RequestParam int size) {
    return orderService.findPaginated(page, size);
  }

}
