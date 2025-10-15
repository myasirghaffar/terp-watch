import {useEffect, React} from "react";
import HeroSection from "../core/components/HeroSection";
import DataTable from "../core/components/DataTable";
import { tableData } from "./tableData";
const Flowery = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <HeroSection
        title={"Flower List"}
        desc={
          ""
        }
        leftBreadCrumTitle={"Dispensary List"}
        breadCrumTitle={"Flowery"}
      />
      <DataTable data={tableData} />
    </>
  );
};

export default Flowery;
