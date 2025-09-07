import { useState } from "react";
import CreateForm from "./CreateForm";
import UrlSelection from "./UrlListScraping";

const CreateAssistantPage = () => {
  const [step, setStep] = useState(1);
  const [urls, setUrls] = useState<string[]>([]);

  return step === 1 ? (
    <CreateForm
      onSubmit={(responseUrls) => {
        setUrls(responseUrls);
        setStep(2);
      }}
    />
  ) : (
    <UrlSelection urls={urls} />
  );
};

export default CreateAssistantPage;
