import { useState } from "react";
import { categories, videos } from "../../../data/home";
import CategoryPills from "./components/CategoryPills";
import PageHeader from "./components/PageHeader";
import VideoGridItem from "./components/VideoGridItem";
import Sidebar from "./components/Sidebar";
import { SidebarProvider } from "../../../contexts/SidebarContext";

const Homepage = () => {
  const [selectedCategory, setselectedCategory] = useState(categories[0]);

  return (
    <main
      className="max-h-screen flex flex-col"
      aria-description="main home page"
    >
      <SidebarProvider>
        <PageHeader />
      </SidebarProvider>
      <section className="grid grid-cols-[auto_1fr] flex-grow-1 overflow-auto">
        <SidebarProvider>
          <Sidebar />
        </SidebarProvider>

        <div className="overflow-x-hidden px-8 pb-4 ">
          <div className="sticky top-0 bg-white z-10 pb-4">
            <CategoryPills
              categories={categories}
              selectedCategory={selectedCategory}
              onSelect={setselectedCategory}
            />
          </div>
          <div
            className="grid gap-4 grid-cols-[repeat(auto-fill,_minmax(300px,_1fr))] "
            aria-label="Video section"
          >
            {videos.map((video) => (
              <VideoGridItem key={video.id} {...video} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Homepage;
