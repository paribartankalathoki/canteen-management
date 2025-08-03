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
package com.aadiminnovation.canteen.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.aadiminnovation.canteen.order.entity.Admin;

/**
 * <<Description Here>>
 * @author Acer
 * @version 
 * @since , Apr 25, 2022
 */
public interface AdminRepository extends JpaRepository<Admin, Long>{

}
