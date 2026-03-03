import { useEffect } from "react";
import Header from "./Header";
import { useSelector, useDispatch } from "react-redux";
import useMovieCollection from "../hooks/useMovieCollection";
import MainContainer from "./MainContainer";
import {
  useGetNowPlayingMoviesQuery,
  useGetMovieImageQuery,
} from "../utils/tmdbApi";
import { addNowPlayingMovies, addMovieImage } from "../utils/movieSlice";
import { ThemeProvider } from "../context/ThemeProvider";

const Browse = () => {
  //useMovieCollection();
  const dispatch = useDispatch();

  const { data } = useGetNowPlayingMoviesQuery({
    language: "en-US",
    page: 1,
  });

  const { image } = useGetMovieImageQuery();

  useEffect(() => {
    if (data?.results) {
      dispatch(addNowPlayingMovies(data.results));
      dispatch(addMovieImage(image));
    }
  }, [data, dispatch]);

  return (
    <>
      <Header />
      <MainContainer />
    </>
  );
};

export default Browse;
