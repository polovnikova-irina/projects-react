import {useState} from "react";

export default function useStep(maxStep) {
    const [currentStep, setCurrentStep] = useState(1);


    const checkStep = (step) => {
        if (step < 1) {
            return 1;
        }

        if (step > maxStep) {
            return maxStep;
        }

        return step;
    }

    const next = () => {
        setCurrentStep((prev) => {
            return checkStep(prev + 1);
        });
    };

    const previous = () => {
        setCurrentStep((prev) => {
            return checkStep(prev - 1);
        });
    };

    const reset = () => {
        setCurrentStep(1);
    };

    const setStep = (value) => {
        setCurrentStep((prev) => {
            if (typeof value === "function") {
                const nextStep = value(prev);

                return checkStep(nextStep);
            }

            return checkStep(value);
        });
    };

    const hasNext = currentStep < maxStep;

    const hasPrevious = currentStep > 1;

    return {step: currentStep, next, previous, reset, setStep, hasNext, hasPrevious}
}
