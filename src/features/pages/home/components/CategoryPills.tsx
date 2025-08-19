import { useState, useRef, useEffect } from "react";

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import Button from "../../../../shared/Button";

const CategoryPills = ({
  categories,
  selectedCategory,
  onSelect,
}: CategoryPhillProps) => {
  const [isLeftVisible, setIsLeftVisible] = useState<boolean>(true);
  const [isRightVisible, setIsRightVisible] = useState<boolean>(true);
  const [translate, setTranslate] = useState<number>(300);
  const containerRef = useRef<HTMLDivElement>(null);

  const TRANSLATE_AMOUNT: number = 200;

  useEffect(() => {
    if (containerRef.current == null) return;

    const observer = new ResizeObserver((entries) => {
      const container = entries[0]?.target;

      if (container == null) return;
      setIsLeftVisible(translate > 0);
      setIsRightVisible(
        translate + container.clientWidth < container.scrollWidth
      );
    });

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [categories, translate]);

  return (
    <div ref={containerRef} className="overflow-x-hidden relative">
      <div
        className="flex whitespace-nowrap gap-3 transition-transform w-[max-content] pt-3.5"
        style={{ transform: `translateX(-${translate}px)` }}
      >
        {categories.map((category) => (
          <Button
            key={category}
            onClick={() => onSelect(category)}
            variant={selectedCategory === category ? "dark" : "default"}
            className="py-1 px-3 rounded-lg whitespace-nowrap hover:bg-dark-hover hover:text-white"
          >
            {category}
          </Button>
        ))}
      </div>
      {isLeftVisible && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 bg-gradient-to-r from-white from-50% to-transparent w-32 h-full">
          <Button
            size={"icon"}
            variant={"ghost"}
            onClick={() => {
              setTranslate((translate) => {
                const newTranslate = translate - TRANSLATE_AMOUNT;

                if (newTranslate <= 0) return 0;
                return newTranslate;
              });
            }}
            className="h-full aspect-square p-1.5 w-auto"
          >
            <ChevronLeftIcon />
          </Button>
        </div>
      )}

      {isRightVisible && (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 bg-gradient-to-l from-white from-50% to-transparent w-32 h-full flex justify-end">
          <Button
            size={"icon"}
            variant={"ghost"}
            onClick={() => {
              setTranslate((translate) => {
                if (containerRef.current == null) return translate;
                const newTranslate = translate + TRANSLATE_AMOUNT;
                const edge = containerRef.current.scrollWidth;
                const width = containerRef.current.clientWidth;

                if (newTranslate + width >= edge) return edge - width;

                return newTranslate;
              });
            }}
            className="h-full aspect-square p-1.5 w-auto"
          >
            <ChevronRightIcon />
          </Button>
        </div>
      )}
    </div>
  );
};

export default CategoryPills;
