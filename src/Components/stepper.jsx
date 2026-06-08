const steps = [
  { label: "Campaign Setup" },
  { label: "Review Booking" },
  { label: "Payment" },
  { label: "Confirmation" },
];

export const Stepper = ({ currentStep = 1 }) => {
  return (
    <div className="flex items-start w-full px-6 py-4">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isCompleted = stepNumber < currentStep;
        const isActive = stepNumber === currentStep;

        return (
          <div key={index} className="flex items-start flex-1 last:flex-none">
            
            {/* Step circle + label */}
            <div className="flex flex-col items-center">
              <span className="text-xs text-gray-500 mb-2 whitespace-nowrap">
                {step.label}
              </span>
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-medium
                 ${isActive
      ? "bg-orange-500 text-white"
      : isCompleted
      ? "bg-gray-400 text-white"
      : "bg-gray-300 text-gray-500"
    }`}
              >
                {stepNumber}
              </div>
            </div>

            {/* Connector line between steps */}
            {index < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mt-[42px] ${
                isActive ? "bg-orange-500" : "bg-gray-400"
              }`} />
            )}

          </div>
        );
      })}
    </div>
  );
}
            

// Step 1 active (your screenshot)
{/* <Stepper currentStep={1} /> */}

// Move to next step
{/* <Stepper currentStep={2} /> */}