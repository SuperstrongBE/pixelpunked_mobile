import {ImageFormat, Skia} from "@shopify/react-native-skia";
import {CameraCapturedPicture} from "expo-camera";
import * as FileSystem from "expo-file-system";
import {ImageManipulator} from "expo-image-manipulator";

export async function cropImage(photo: CameraCapturedPicture) {
  console.log("cropImage", photo);
  try {
    const size = Math.min(photo.width, photo.height);
    const crop = {
      originX: (photo.width - size) / 2,
      originY: (photo.height - size) / 2,
      width: size,
      height: size,
    };

    console.log("crop", crop);

    const squarePhotoContext = ImageManipulator.manipulate(photo.uri);
    squarePhotoContext.crop(crop);
    const squarePhoto = await squarePhotoContext.renderAsync();
    const image = await squarePhoto.saveAsync({compress: 0.7});
    console.log("image");

    return image;
  } catch (error) {
    console.log("error", error);
    return null;
  }
  // This is your 1:1 image
}

/**
 * Draw anything you want on an offscreen Skia canvas and save it.
 * @param width px
 * @param height px
 * @param draw a function that receives the Skia canvas and Skia API
 * @param format "png" | "jpeg"
 * @param quality JPEG quality 0–100 (ignored for png)
 * @returns file:// URI inside documentDirectory
 */
export async function renderOffScreenImage(
  width: number,
  height: number,
  draw: (
    canvas: ReturnType<typeof Skia.Surface.MakeOffscreen>["getCanvas"],
    skia: typeof Skia
  ) => void,
  format: "png" | "jpeg" = "png",
  quality: number = 90
) {
  const surface = Skia.Surface.MakeOffscreen(width, height);
  if (!surface) throw new Error("Failed to create offscreen surface");

  const canvas = surface.getCanvas();

  // optional: clear with a background
  canvas.clear(Skia.Color("white"));

  // your custom drawing
  draw(canvas, Skia);
  console.log("canvas drawn");
  // snapshot + encode
  const image = surface.makeImageSnapshot();
  console.log("Snapshot");
  const base64 =
    format === "jpeg"
      ? image.encodeToBase64(ImageFormat.JPEG, quality)
      : image.encodeToBase64(ImageFormat.PNG);

  const filename = `skia_${Date.now()}.${format === "jpeg" ? "jpg" : "png"}`;
  const uri = `${FileSystem.documentDirectory}${filename}`;
  console.log("uri", uri);
  await FileSystem.writeAsStringAsync(uri, base64, {
    encoding: FileSystem.EncodingType.Base64,
  });
  return uri;
}
