type CategoryPhillProps = {
  categories: string[];
  selectedCategory: string;
  onSelect: (category: string) => void;
};
type VideoGridItemProps = {
  id: string;
  title: string;
  channel: {
    id: string;
    name: string;
    profileUrl: string;
  };
  views: number;
  postedAt: Date;
  duration: number;
  thumbnailUrl: string;
  videoUrl: string;
};

type PageHeaderFirstSectionProps = {
  hidden?: boolean;
};
