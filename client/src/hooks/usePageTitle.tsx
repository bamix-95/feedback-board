import { useEffect } from "react";

const usePageTitle = (title: string) => {
  useEffect(() => {
    document.title = `TrackIt | ${title}`;
    return () => {
      document.title = "TrackIt";
    };
  }, [title]);
};

export default usePageTitle;
