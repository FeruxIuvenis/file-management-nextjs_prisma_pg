export type ImageType = {
      id: number,
      title: string,
      description?: string,
      imageFile: File,
      tags: string[],
      created_at: Date
}