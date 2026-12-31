package com.mk.kruthika;

import android.content.ContentValues;
import android.content.Context;
import android.net.Uri;
import android.os.Build;
import android.provider.MediaStore;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

@CapacitorPlugin(name = "BackupFolder")
public class BackupFolderPlugin extends Plugin {

    @PluginMethod
    public void saveBackup(PluginCall call) {

        String jsonData = call.getString("data");

        if (jsonData == null || jsonData.isEmpty()) {
            call.reject("Backup data is empty.");
            return;
        }

        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) {
            call.reject("Direct Downloads backup requires Android 10 or newer.");
            return;
        }

        try {

            Context context = getContext();

            String fileName = "KruthikaWorld_Backup.json";

            String relativePath =
                    "Download/KruthikaWorldBackups/";

            Uri collection = MediaStore.Downloads.EXTERNAL_CONTENT_URI;

            // Find and remove the previous backup file.
            String selection =
                    MediaStore.MediaColumns.DISPLAY_NAME + "=? AND " +
                    MediaStore.MediaColumns.RELATIVE_PATH + "=?";

            String[] selectionArgs = {
                    fileName,
                    relativePath
            };

            context.getContentResolver().delete(
                    collection,
                    selection,
                    selectionArgs
            );

            // Create the new backup file.
            ContentValues values = new ContentValues();

            values.put(
                    MediaStore.MediaColumns.DISPLAY_NAME,
                    fileName
            );

            values.put(
                    MediaStore.MediaColumns.MIME_TYPE,
                    "application/json"
            );

            values.put(
                    MediaStore.MediaColumns.RELATIVE_PATH,
                    relativePath
            );

            values.put(
                    MediaStore.MediaColumns.IS_PENDING,
                    1
            );

            Uri fileUri = context.getContentResolver().insert(
                    collection,
                    values
            );

            if (fileUri == null) {
                call.reject("Unable to create backup file.");
                return;
            }

            // Write JSON backup data.
            try (OutputStream output =
                    context.getContentResolver()
                            .openOutputStream(fileUri, "w")) {

                if (output == null) {
                    throw new Exception("Unable to open backup file.");
                }

                output.write(
                        jsonData.getBytes(StandardCharsets.UTF_8)
                );

                output.flush();
            }

            // Make the file visible in Downloads.
            ContentValues completed = new ContentValues();

            completed.put(
                    MediaStore.MediaColumns.IS_PENDING,
                    0
            );

            context.getContentResolver().update(
                    fileUri,
                    completed,
                    null,
                    null
            );

            JSObject result = new JSObject();

            result.put("success", true);

            result.put("fileName", fileName);

            result.put(
                    "folder",
                    "Download/KruthikaWorldBackups"
            );

            call.resolve(result);

        } catch (Exception error) {

            call.reject(
                    "Backup saving failed: " + error.getMessage(),
                    error
            );

        }
    }
}