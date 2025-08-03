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
package com.aadiminnovation.canteen.repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;
import com.aadiminnovation.canteen.order.entity.Orders;

/**
 * <<Description Here>>
 * 
 * @author Acer
 * @version
 * @since , Apr 6, 2022
 */
@Repository
public interface OrderRepository extends CrudRepository<Orders, Long> {

	void deleteById(Long id);

	Page<Orders> findByOrderByIdDesc(Pageable page);


	/**
	 *<<Add description here>>
	 * @param orderId
	 * @return
	 * @author
	 * @since , Modified In: @version, By @author
	 */
	List<Orders> findByOrderId(Long orderId);

  /**
   *<<Add description here>>
   * @return
   * @author
   * @since , Modified In: @version, By @author
   */
  List<Orders> findByOrderByIdDesc();

}
