import { ExportNavigation } from "./ExportNavigation";
import { getExportPageParts, type WobloPageId } from "../_lib/woblo";

export function WobloPage({ pageId }: { pageId: WobloPageId }) {
  const { contentHtml, tailHtml } = getExportPageParts(pageId);

  return (
    <>
      <link rel="stylesheet" href={`/woblo/${pageId}/styles.css`} />
      <main className="ritm-export-page">
        <div id="root">
          <div id="app-wrapper" className="App" data-route="/horizons/" style={{ height: "842px" }}>
            <div className="NavigationContainer">
              <ExportNavigation />
              <div
                className="ritm-content-fragment"
                dangerouslySetInnerHTML={{ __html: contentHtml }}
              />
            </div>
            <div
              className="ritm-tail-fragment"
              dangerouslySetInnerHTML={{ __html: tailHtml }}
            />
          </div>
        </div>
      </main>
    </>
  );
}
