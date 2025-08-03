package com.aadiminnovation.canteen.constants;

import org.springframework.stereotype.Component;

/**
 * @Author: Paribartan Kalathoki
 * Created On:- Apr 6, 2022
 */

@Component
public class FilePath {
    public static String getOSPath() {
        final String os = System.getProperty("os.name").toLowerCase();
        if (os.contains("win")) {
            return FileUploadDirectory.WINDOWS_PATH;
        } else {
            return FileUploadDirectory.Linux_PATH;
        }
    }
}
