import Home from "./pages/Home";
import DownloadedImageProvider from "./providers/DownloadedImageProvider";
import ImageGenerationStateProvider from "./providers/ImageGenerationStateProvider";
import ImageParamsProvider from "./providers/ImageParamsProvider";

function App() {
  return (
    <>
      <ImageParamsProvider>
        <ImageGenerationStateProvider>
          <DownloadedImageProvider>
            <Home />
          </DownloadedImageProvider>
        </ImageGenerationStateProvider>
      </ImageParamsProvider>
    </>
  );
}

export default App;
