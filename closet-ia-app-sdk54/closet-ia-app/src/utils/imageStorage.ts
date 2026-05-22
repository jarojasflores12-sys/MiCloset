import * as FileSystem from 'expo-file-system';

const CLOSET_DIR = `${FileSystem.documentDirectory ?? ''}closet-images/`;

export async function saveImageLocally(sourceUri: string): Promise<string> {
  if (!FileSystem.documentDirectory) {
    return sourceUri;
  }

  const dirInfo = await FileSystem.getInfoAsync(CLOSET_DIR);
  if (!dirInfo.exists) {
    await FileSystem.makeDirectoryAsync(CLOSET_DIR, { intermediates: true });
  }

  const extensionMatch = sourceUri.match(/\.(jpg|jpeg|png|webp)$/i);
  const extension = extensionMatch?.[1] ?? 'jpg';
  const filename = `prenda-${Date.now()}.${extension}`;
  const destination = `${CLOSET_DIR}${filename}`;

  await FileSystem.copyAsync({ from: sourceUri, to: destination });
  return destination;
}
