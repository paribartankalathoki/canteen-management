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
package com.aadiminnovation.canteen.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import com.aadiminnovation.canteen.dto.OrderCreateDto;
import com.aadiminnovation.canteen.dto.OrderListResponseDto;
import com.aadiminnovation.canteen.dto.OrderPaginationDto;
import com.aadiminnovation.canteen.dto.OrderResponseDto;
import com.aadiminnovation.canteen.dto.OrderUpdateDto;
import com.aadiminnovation.canteen.order.entity.Orders;
import com.aadiminnovation.canteen.repository.OrderRepository;

/**
 * <<Description Here>>
 * 
 * @author Acer
 * @version
 * @since , Apr 6, 2022
 */
@Service
public class OrderService implements OrderServiceImpl {
	@Autowired
	  private OrderRepository orderRepository;

	  public OrderPaginationDto findPaginated(int page, int size) {
	    Pageable pageable = PageRequest.of(page, size);

	    List<Orders> totalOrders = (List<Orders>) orderRepository.findByOrderByIdDesc(); 
	    long totalRecords = totalOrders.size();

	    int totalPages = (int) totalRecords / size;

	    Page<Orders> pagedResult = orderRepository.findByOrderByIdDesc(pageable);

	    List<OrderResponseDto> orderResponseList = new ArrayList<>();

	    for (Orders order : pagedResult) {
	      orderResponseList.add(getorderResponseDto(order));
	    }

	    Long dataSize = (long) orderResponseList.size();

	    OrderPaginationDto response = new OrderPaginationDto();

	    response.setOrders(orderResponseList);
	    response.setTotal(totalRecords);
	    response.setNumberOfElements(dataSize);
	    response.setSize(size);
	    response.setPageNumber(page);
	    response.setTotalPages(totalPages);
	    return response;
	  }


	/**
	 * <<Add description here>>
	 * 
	 * @param request adding the order part is done here
	 * @return
	 * @author
	 * @since , Modified In: @version, By @author
	 */
	public OrderResponseDto addOrder(OrderCreateDto request) {

		Orders orders = new Orders();
		orders.setId(request.getId());
		orders.setName(request.getName());
		orders.setQty(request.getQty());
		orders.setStatus(request.getStatus());
		orders.setTotalPrice(request.getTotalPrice());
		orders.setOrderDate(LocalDateTime.now());
		System.out.println("Inserting item");

		return getorderResponseDto(orderRepository.save(orders));
	}

	/**
	 * <<Add description here>> updating work is done here
	 * 
	 * @param id
	 * @param request
	 * @return
	 * @author
	 * @since , Modified In: @version, By @author
	 */
	public Orders update(Long id, OrderUpdateDto request) {

		// find user by id and set the new values
		Optional<Orders> optional = orderRepository.findById(id);
		if (optional.isPresent()) {
			Orders orders = optional.get();
			orders.setId(request.getId());
			orders.setName(request.getName());
			orders.setQty(request.getQty());
			orders.setStatus(request.getStatus());
			orders.setTotalPrice(request.getTotalPrice());
			return orderRepository.save(orders);
		}
		return null;
	}

	/**
	 * <<Add description here>>
	 * 
	 * @param id
	 * @author
	 * @since , Modified In: @version, By @author
	 */
	public void delete(Long id) {
		orderRepository.deleteById(id);
	}

	/**
	 * <<Add description here>>
	 * 
	 * @return
	 * @author
	 * @since , Modified In: @version, By @author
	 */
	public OrderListResponseDto getAll() {

		List<OrderResponseDto> orderResponseList = new ArrayList<>();

		List<Orders> orders = (List<Orders>) orderRepository.findByOrderByIdDesc();
		Long dataSize = orderRepository.count();

		for (Orders order : orders) {
			orderResponseList.add(getorderResponseDto(order));
		}

		OrderListResponseDto response = new OrderListResponseDto();
		response.setOrders(orderResponseList);
//		response.setTotal(dataSize);
		return response;
	}

	private OrderResponseDto getorderResponseDto(Orders savedOrders) {
		OrderResponseDto response = new OrderResponseDto();
		response.setId(savedOrders.getId());
		response.setName(savedOrders.getName());
		response.setQty(savedOrders.getQty());
		response.setStatus(savedOrders.getStatus());
		response.setTotalPrice(savedOrders.getTotalPrice());
		response.setOrderDate(savedOrders.getOrderDate());
		response.setOrderId(savedOrders.getOrderId());

		return response;
	}

	/**
	 * <<Add description here>>
	 * 
	 * @param id
	 * @return
	 * @author
	 * @since , Modified In: @version, By @author
	 */
	public OrderResponseDto get(Long id) {
		Optional<Orders> optionalOrders = orderRepository.findById(id);
		if (optionalOrders.isPresent()) {
			return getorderResponseDto(optionalOrders.get());
		}
		return null;
	}

	/**
	 * <<Add description here>>
	 * 
	 * @param request
	 * @return
	 * @author
	 * @since , Modified In: @version, By @author
	 */
	public OrderListResponseDto savedOrders(List<Orders> request) {

		List<OrderResponseDto> newOrderResponseDto = new ArrayList<>();

		OrderListResponseDto response = new OrderListResponseDto();

		Long orderId = this.randomOrderIdGenerator();

		for (int i = 0; i < request.size(); i++) {
			Orders order = new Orders();
			order.setName(request.get(i).getName());
			order.setOrderDate(request.get(i).getOrderDate());
			order.setQty(request.get(i).getQty());
			order.setStatus(request.get(i).getStatus());
			order.setTotalPrice(request.get(i).getTotalPrice());
			order.setOrderId(orderId);
			orderRepository.save(order);
			newOrderResponseDto.add(getorderResponseDto(order));
		}

		response.setOrders(newOrderResponseDto);
		response.setOrderId(orderId);
		return response;
	}

	/**
	 * <<Add description here>>
	 * 
	 * @author
	 * @since , Modified In: @version, By @author
	 */
	public Long randomOrderIdGenerator() {
		LocalDateTime localDateTime = LocalDateTime.now();

		String randomValue = localDateTime.getHour() + "" + localDateTime.getMinute() + "" + localDateTime.getSecond();

		System.out.println("Random number: " + randomValue);
		return Long.parseLong(randomValue);
	}

	/**
	 * <<Add description here>>
	 * 
	 * @return
	 * @author
	 * @since , Modified In: @version, By @author
	 */
	public Long gettodayorder() {
		return orderRepository.count();
	}

	/**
	 * <<Add description here>>
	 * 
	 * @param orderId
	 * @author
	 * @since , Modified In: @version, By @author
	 */
	public OrderListResponseDto getOrderId(Long orderId) {
		List<OrderResponseDto> orderListResponse = new ArrayList<>();
		List<Orders> orders = (List<Orders>) orderRepository.findByOrderId(orderId);
		
		Long dataSize = orderRepository.count();
		
		for (Orders order : orders) {
			orderListResponse.add(getorderResponseDto(order));
		}
		
		OrderListResponseDto responseList = new OrderListResponseDto();
		responseList.setOrders(orderListResponse);
		responseList.setOrderId(orderId);

//		responseList.setTotal(dataSize);
		return responseList;

	}

 

}
