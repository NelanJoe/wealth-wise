import { useSearchParams } from "react-router-dom";
import { Button } from "../ui/button";
import type { Category } from "@/schemas/category.schema";
import { cn } from "@/libs/utils";

type CategoriesProps = {
  categories: Category[];
};

export default function Categories({ categories }: CategoriesProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategories = (searchParams.get("categories") ?? "")
    .split(",")
    .filter(Boolean)
    .map((category) => category.toLowerCase());

  const toggleCategory = (categoryName: string) => {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        const selected = (next.get("categories") ?? "")
          .split(",")
          .filter(Boolean);
        const updatedCategories = selected.some(
          (category) => category.toLowerCase() === categoryName.toLowerCase()
        )
          ? selected.filter(
              (category) =>
                category.toLowerCase() !== categoryName.toLowerCase()
            )
          : [...selected, categoryName];

        if (updatedCategories.length) {
          next.set("categories", updatedCategories.join(","));
        } else {
          next.delete("categories");
        }
        return next;
      }
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        size="sm"
        className="rounded-full bg-blue-500 hover:bg-blue-500/80"
        aria-pressed={selectedCategories.length === 0}
        onClick={() =>
          setSearchParams(
            (current) => {
              const next = new URLSearchParams(current);
              next.delete("categories");
              return next;
            }
          )
        }
      >
        Semua
      </Button>
      {categories.map((category) => (
        <Button
          size="sm"
          key={category.uid}
          className={cn(
            `rounded-full bg-blue-500 hover:bg-blue-500/80 capitalize`,
            selectedCategories.includes(category.name.toLowerCase()) &&
              "bg-blue-500/60"
          )}
          onClick={() => toggleCategory(category.name)}
          aria-pressed={selectedCategories.includes(
            category.name.toLowerCase()
          )}
        >
          {category.name}
        </Button>
      ))}
    </div>
  );
}
