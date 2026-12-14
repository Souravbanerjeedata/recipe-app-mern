import { Route, Routes } from "react-router";
import Home from "./pages/Home";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path={"/"} element={<Home />} />
        <Route path={"/auth"} element={<Auth />} />
        <Route path={"/create-recipe"} element={<CreateRecipe />} />
        <Route path={"/saved-recipes"} element={<SavedRecipes />} />
      </Routes>
    </div>
  );
};

export default App;
