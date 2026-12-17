const files = import.meta.glob<{ default: ImageMetadata }>('../../assets/diagrams/*-architecture.jpg', { eager: true });

export function getDiagram(slug: string): ImageMetadata | undefined {
  return files[`../../assets/diagrams/${slug}-architecture.jpg`]?.default;
}
