package com.aadiminnovation.canteen.controller;

import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

import org.apache.maven.shared.utils.io.FileUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.aadiminnovation.canteen.constants.FilePath;
import com.aadiminnovation.canteen.core.enums.Status;
import com.aadiminnovation.canteen.dto.ItemCreateDto;
import com.aadiminnovation.canteen.dto.ItemListResponseDto;
import com.aadiminnovation.canteen.dto.ItemResponseDto;
import com.aadiminnovation.canteen.dto.ItemUpdateDto;
import com.aadiminnovation.canteen.order.entity.Item;
import com.aadiminnovation.canteen.service.ItemService;

@CrossOrigin(origins="*")
@RestController
@RequestMapping("/api/v1/items")
public class ItemController {
  
	public String initialDocument = "images/";

	@Value("${file.upload-directory}")
	public String windowsPath;

	@Autowired
	public ItemService itemService;
	
	@PostMapping
	@ResponseStatus(code = HttpStatus.CREATED)
	public ItemResponseDto addItem(@RequestBody ItemCreateDto request) {
		return itemService.addItem(request);
	}
	
	@GetMapping("/gettotal")
	@ResponseStatus(code = HttpStatus.OK)
	public long totalCount() {
	  return itemService.gettotal();
	}
	
	@PostMapping("/image")
	public String uploadFile(@RequestPart("file")  MultipartFile multipartFile) {
		/**
		 * @Author: Paribartan Kalathoki
		 * Created On:- Apr 6, 2022
		 * Need to separate into different service
		 */
		try {
			InputStream stream = multipartFile.getInputStream();
			final byte[] bytes = multipartFile.getBytes();

			Path path = Paths.get(FilePath.getOSPath() + this.initialDocument);
			if (!Files.exists(path)) {
				new File(FilePath.getOSPath() + this.initialDocument).mkdirs();
			}

			final String imagePath = this.initialDocument + System.currentTimeMillis() + "." + FileUtils
					.getExtension(multipartFile.getOriginalFilename()).toLowerCase();

			path = Paths.get(FilePath.getOSPath() + imagePath);

			Files.write(path, bytes);

			return "File Uploaded Successfully !!";
		} catch (IOException e) {
			return "Error wile writing file {}" + e;
		}
	}

	@PutMapping("/{id}")
	@ResponseStatus(code = HttpStatus.OK)
	public Item update(@PathVariable Long id, @RequestBody ItemUpdateDto request) {
		return itemService.update(id, request);
	}
	
	@GetMapping
	@ResponseStatus(code = HttpStatus.OK)
	public ItemListResponseDto getAll() {
		return itemService.getAll();
	}
	
	@GetMapping("/{id}")
	@ResponseStatus(code = HttpStatus.OK)
	public ItemResponseDto get(@PathVariable Long id) {
		return itemService.get(id);
	}
	
	@GetMapping("/food/{status}")
	@ResponseStatus(code = HttpStatus.OK)
	public ItemListResponseDto getstatus(@PathVariable Status status) {
	  return itemService.getStatus(status);
	}
	
	@DeleteMapping("/delete/{id}")
	@ResponseStatus(code = HttpStatus.NO_CONTENT)
	public void delete(@PathVariable Long id) {
		itemService.delete(id);
	}
	
	@DeleteMapping("/deleteitems")
	public void deleteContacts( @RequestBody List<Long> id) {
		itemService.deleteItems( id);

	}

}
