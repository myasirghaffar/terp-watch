import { useEffect, useState } from "react";
import DataTable from "../core/components/DataTable";
import HeroSection from "../core/components/HeroSection";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../axios/axios";
import { fetchDispensaryList } from "../store/dispensarySlice";
import { useDispatch, useSelector } from "react-redux";

const Surterra = () => {
  const [dispensaryData, setDispensaryData] = useState([]);
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const {dispensaryId}  = useParams();
  const navigate = useNavigate();

  const { dispensaryList: dispensaryItems, loading: loadingList } = useSelector((state) => state.dispensaryList);
  const dispensaryType = dispensaryItems.find((item) => item._id === dispensaryId);
  
  useEffect(() => {
    if (dispensaryItems.length === 0) {
      dispatch(fetchDispensaryList());
    }
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (loadingList) return;
    if(!loadingList && dispensaryItems.length ===0) return navigate('/');
    if (!dispensaryItems.some((el) => el._id === dispensaryId)) {
      navigate(`/dispensary/${dispensaryItems[0]?._id}`);
    }
  }, [dispensaryItems.length, loadingList, dispensaryId]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await axiosInstance.get("/dispensary");
        setDispensaryData(response?.data?.dispensaries);
      } catch (error) {
        console.log(error);
        toast.error("An error occurred while fetching data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const currentData = dispensaryData.filter((item) => item.category?._id === dispensaryId);

  return (
    <>
      <HeroSection
        title={dispensaryType?.name || ''}
        desc={''}
        breadCrumTitle={dispensaryType?.name || "Surterra"}
        leftBreadCrumTitle={"Dispensary List"}
      />
      <DataTable data={currentData} loading={loading} />
    </>
  );
};

export default Surterra;
