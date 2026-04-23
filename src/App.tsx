import React, { useState, useEffect } from "react";
import FirstPage from "./pages/FirstPage";
import HomePage from "./pages/HomePage";
import ThirdPage from "./pages/ThirdPage";

type PageType = "first" | "home" | "third";

// Page metadata map
const PAGE_META: Record<PageType, { title: string; path: string }> = {
  first: { title: "First Page", path: "/first-page" },
  home:  { title: "Home Page",  path: "/home"       },
  third: { title: "Third Page", path: "/third-page" },
};

// Extend window to include dataLayer for TypeScript
declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>("home");

  const navigateTo = (page: PageType) => {
    setCurrentPage(page);
  };

  // ✅ Fire a virtual page view every time currentPage changes
  useEffect(() => {
    const { title, path } = PAGE_META[currentPage];

    // Update the browser tab title
    document.title = title;

    // Push virtual page view event to GTM dataLayer
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event:     "virtual_page_view",
      page_path:  path,
      page_title: title,
    });

  }, [currentPage]);

  return (
    <div>
      {currentPage === "first" && (
        <FirstPage onNavigateToHome={() => navigateTo("home")} />
      )}
      {currentPage === "home" && (
        <HomePage
          onNavigateToFirst={() => navigateTo("first")}
          onNavigateToThird={() => navigateTo("third")}
        />
      )}
      {currentPage === "third" && (
        <ThirdPage onNavigateToHome={() => navigateTo("home")} />
      )}
    </div>
  );
};

export default App;

// import React, { useState } from "react";
// import FirstPage from "./pages/FirstPage";
// import HomePage from "./pages/HomePage";
// import ThirdPage from "./pages/ThirdPage";

// type PageType = "first" | "home" | "third";

// const App: React.FC = () => {
//   const [currentPage, setCurrentPage] = useState<PageType>("home");

//   const navigateTo = (page: PageType) => {
//     setCurrentPage(page);
//   };

//   return (
//     <div>
//       {currentPage === "first" && (
//         <FirstPage onNavigateToHome={() => navigateTo("home")} />
//       )}
//       {currentPage === "home" && (
//         <HomePage
//           onNavigateToFirst={() => navigateTo("first")}
//           onNavigateToThird={() => navigateTo("third")}
//         />
//       )}
//       {currentPage === "third" && (
//         <ThirdPage onNavigateToHome={() => navigateTo("home")} />
//       )}
//     </div>
//   );
// };

// export default App;

