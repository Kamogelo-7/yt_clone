import { Link } from "react-router-dom";
import {
  ArrowBigLeftDashIcon,
  Bell,
  MenuIcon,
  MicIcon,
  SearchIcon,
  Upload,
  User,
  Youtube,
} from "lucide-react";
import Button from "../../../../shared/Button";
import { useState } from "react";
import { useSidebarContext } from "../../../../contexts/SidebarContext";

const PageHeader = () => {
  const [showFullSearchWidth, setshowFullSearchWidth] =
    useState<boolean>(false);

  const handleSearchWidthShow = () => {
    setshowFullSearchWidth(true);
  };

  return (
    <section className="flex gap-10 lg:gap-20 justify-between mt-1 pt-2 lg:mt-5 mx-4">
      <PageHeaderFirstSection hidden={showFullSearchWidth} />
      <form
        className={`${
          showFullSearchWidth ? "flex" : "hidden md:flex "
        } gap-4 flex-grow justify-center`}
      >
        {showFullSearchWidth && (
          <Button
            onClick={() => setshowFullSearchWidth(false)}
            type="button"
            size={"icon"}
            variant={"ghost"}
            className="flex-shrink-0"
          >
            <ArrowBigLeftDashIcon />
          </Button>
        )}

        <div className="flex flex-grow max-w-[600px]">
          <input
            type="search"
            placeholder="Serach"
            className="rounded-l-full border border-border shadow-inner shadow-border py-1 px-4 text-lg w-full focus:border-blue-500 outline-none"
          />
          <Button className="py-2 px-4 rounded-r-full border border-border border-l-0 flex-shrink-0">
            <SearchIcon />
          </Button>
        </div>
        <Button type="button" size={"icon"} className="flex-shrink-0">
          <MicIcon />
        </Button>
      </form>

      <div
        className={`${
          showFullSearchWidth ? "hidden" : "flex"
        } "flex shrink-0 md-gap-2`}
      >
        <Button
          onClick={handleSearchWidthShow}
          variant={"ghost"}
          size={"icon"}
          className="md:hidden"
        >
          <SearchIcon />
        </Button>
        <Button variant={"ghost"} size={"icon"} className="md:hidden">
          <MicIcon />
        </Button>
        <Button variant={"ghost"} size={"icon"}>
          <Upload />
        </Button>
        <Button variant={"ghost"} size={"icon"}>
          <Bell />
        </Button>
        <Button variant={"ghost"} size={"icon"}>
          <User />
        </Button>
      </div>
    </section>
  );
};

export default PageHeader;

export const PageHeaderFirstSection = ({
  hidden,
}: PageHeaderFirstSectionProps) => {
  const { toggle } = useSidebarContext();

  return (
    <div
      className={`${
        hidden ? "hidden" : "flex"
      } flex gap-4 items-center flex-shrink-0`}
    >
      <Button onClick={toggle} variant={"ghost"} size={"icon"}>
        <MenuIcon />
      </Button>

      <Link to="/contact">
        <span className="font-medium text-2xl flex">
          <Youtube
            color="black"
            fill="red"
            size={25}
            className="translate-y-1 mx-1.5"
          />
          Youtube
        </span>
      </Link>
    </div>
  );
};
