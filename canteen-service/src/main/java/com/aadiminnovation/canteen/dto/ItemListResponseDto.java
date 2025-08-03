package com.aadiminnovation.canteen.dto;



import java.util.List;

public class ItemListResponseDto {
	
	private List<ItemResponseDto> item;
	private int total;
	
	public List<ItemResponseDto> getItem() {
		return item;
	}
	public void setItem(List<ItemResponseDto> item) {
		this.item = item;
	}
	public int getTotal() {
		return total;
	}
	public void setTotal(int total) {
		this.total = total;
	}

}
