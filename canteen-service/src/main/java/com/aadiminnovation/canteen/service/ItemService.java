package com.aadiminnovation.canteen.service;


import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import javax.transaction.Transactional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.aadiminnovation.canteen.core.enums.Status;
import com.aadiminnovation.canteen.dto.ItemCreateDto;
import com.aadiminnovation.canteen.dto.ItemListResponseDto;
import com.aadiminnovation.canteen.dto.ItemResponseDto;
import com.aadiminnovation.canteen.dto.ItemUpdateDto;
import com.aadiminnovation.canteen.order.entity.Item;
import com.aadiminnovation.canteen.repository.ItemRepository;

@Service
public class ItemService {

  @Autowired
  private ItemRepository itemRepository;

  // creating ko kaam yeta gariyeko xa
  public ItemResponseDto addItem(ItemCreateDto request) {
    Item item = new Item();
    item.setName(request.getName());
    item.setStatus(request.getStatus());
    item.setPrice(request.getPrice());
    Item savedItem = itemRepository.save(item);

    return null;
  }

  // updating ko kaaam eta gariyeko xa
  public Item update(Long id, ItemUpdateDto request) {
    // find user by id and set the new values
    Optional<Item> optional = itemRepository.findById(id);
    if (optional.isPresent()) {
      Item item = optional.get();
      item.setName(request.getName());
      item.setStatus(request.getStatus());
      item.setPrice(request.getPrice());
      return itemRepository.save(item);
    }
    return null;
  }


  public ItemListResponseDto getAll() {
    List<ItemResponseDto> itemResponseList = new ArrayList<>();

    List<Item> items = (List<Item>) itemRepository.findAll();

    for (Item item : items) {
      itemResponseList.add(getItemResponseDto(item));
    }

    ItemListResponseDto response = new ItemListResponseDto();
    response.setItem(itemResponseList);
    response.setTotal(itemResponseList.size());
    return response;
  }


  private ItemResponseDto getItemResponseDto(Item savedItem) {
    ItemResponseDto response = new ItemResponseDto();
    response.setId(savedItem.getId());
    response.setName(savedItem.getName());
    response.setStatus(savedItem.getStatus());
    response.setPrice(savedItem.getPrice());

    return response;
  }

  public ItemResponseDto get(Long id) {
    Optional<Item> optionalItem = itemRepository.findById(id);
    if (optionalItem.isPresent()) {
      return getItemResponseDto(optionalItem.get());
    }
    return null;

  }

  public void delete(Long id) {

    itemRepository.deleteById(id);

  }

  @Transactional
  public void deleteItems(List<Long> id) {
    // TODO Auto-generated method stub
    itemRepository.deleteByIdIn(id);

  }

  /**
   * Filter items with status
   * 
   * @param status
   * @return
   * @author
   * @since , Modified In: @version, By @author
   */
  public ItemListResponseDto getStatus(Status status) {

    List<ItemResponseDto> response = new ArrayList<>();
    List<Item> items = itemRepository.findByStatus(status);

    for (Item item : items) {
      System.out.print(item.toString());
      response.add(getItemResponseDto(item));
    }

    ItemListResponseDto respolist = new ItemListResponseDto();
    respolist.setItem(response);
    return respolist;

  }

  /**
   *<<Add description here>>
   * @return
   * @author
   * @since , Modified In: @version, By @author
   */
  public long gettotal() {
    return itemRepository.count();
  }

}
