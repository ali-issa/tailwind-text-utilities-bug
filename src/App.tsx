import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

import type { ClassValue } from "clsx";

function cn(...inputs: Array<ClassValue>) {
  return twMerge(clsx(inputs));
}

export const ComponentWithoutMerge = ({
  className,
}: {
  className?: string;
}) => {
  return (
    <div className={`text-tiny ${className}`}>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis id a
      officia eveniet eligendi quas assumenda laborum, eaque quidem fugiat.
      Laborum, ratione nesciunt ipsa quia in tempore esse labore iure.
    </div>
  );
};

export const ComponentWithMerge = ({ className }: { className?: string }) => {
  return (
    <div className={cn("text-tiny", className)}>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis id a
      officia eveniet eligendi quas assumenda laborum, eaque quidem fugiat.
      Laborum, ratione nesciunt ipsa quia in tempore esse labore iure.
    </div>
  );
};

function App() {
  return (
    <>
      <ComponentWithoutMerge className="text-xl" />
      <ComponentWithMerge className="text-xl" />
    </>
  );
}

export default App;
