import { useSearchParams } from "react-router-dom";
import { Input } from "../ui/input";

export default function SearchThread() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchTerm = searchParams.get("search") ?? "";

  const handleSearchTerm = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) {
          next.set("search", value);
        } else {
          next.delete("search");
        }
        return next;
      },
      { replace: true }
    );
  };

  return (
    <div className="space-y-1">
      <label
        htmlFor="thread-search"
        className="block text-sm font-medium"
      >
        Cari diskusi
      </label>
      <Input
        id="thread-search"
        type="search"
        className="w-full ring-primary-blue focus:ring-primary-blue"
        placeholder="Ketik judul diskusi..."
        value={searchTerm}
        onChange={handleSearchTerm}
      />
    </div>
  );
}
