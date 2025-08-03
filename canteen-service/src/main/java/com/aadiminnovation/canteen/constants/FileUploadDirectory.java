package com.aadiminnovation.canteen.constants;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

/**
 * @Author: Paribartan Kalathoki
 * Created On:- Apr 6, 2022
 */

@Component
public class FileUploadDirectory {
    public static String WINDOWS_PATH;
    public static String Linux_PATH = "/var/";
    public static String initialDocument = "aadim-innovation/images/";

    @Value("${file.upload-directory}")
    public void setWindowsPath(String windowsPath) {
        WINDOWS_PATH = windowsPath;
    }
}
