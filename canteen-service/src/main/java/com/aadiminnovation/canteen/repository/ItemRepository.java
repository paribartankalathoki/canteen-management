package com.aadiminnovation.canteen.repository;

import java.util.List;

import org.springframework.data.repository.CrudRepository;
import com.aadiminnovation.canteen.core.enums.Status;
import com.aadiminnovation.canteen.order.entity.Item;


public interface ItemRepository extends CrudRepository<Item, Long> {
  void deleteById(Long id);

  void deleteByIdIn(List<Long> id);
  
  List<Item> findByStatus(Status status);


}
