import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../ui/button";
import { useSearchParams } from "react-router";

interface Props {
    totalPages: number;
    limit?: number;
}

export const CustomPagination = ({ totalPages }: Props) => {
    const [searchParams, setSearchParams] = useSearchParams();

    const queryPage = searchParams.get("page") ?? "1";
    const page = isNaN(+queryPage) ? 1 : +queryPage;

    const handlePageChange = (page: number) => {
        if (page < 1 || page > totalPages) return;

        searchParams.set("page", page.toString());
        setSearchParams(searchParams);
    };

    return (
        <div className="flex items-center justify-center space-x-2 py-6">
            {/* Botón Anterior */}
            <Button
                variant="outline"
                size="sm"
                disabled={page === 1}
                onClick={() => handlePageChange(page - 1)}
                className="bg-gray-800 text-gray-200 border-gray-600 hover:bg-gray-700 hover:text-white disabled:opacity-50"
            >
                <ChevronLeft className="h-4 w-4" />
                Previous
            </Button>

            {/* Botones de página */}
            {Array.from({ length: totalPages }).map((_, index) => (
                <Button
                    key={index}
                    onClick={() => handlePageChange(index + 1)}
                    variant={page === index + 1 ? "default" : "outline"}
                    size="sm"
                    className={
                        page === index + 1
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "bg-gray-800 text-gray-200 border-gray-600 hover:bg-gray-700 hover:text-white"
                    }
                >
                    {index + 1}
                </Button>
            ))}

            {/* Botón Siguiente */}
            <Button
                variant="outline"
                size="sm"
                disabled={page === totalPages}
                onClick={() => handlePageChange(page + 1)}
                className="bg-gray-800 text-gray-200 border-gray-600 hover:bg-gray-700 hover:text-white disabled:opacity-50"
            >
                Next
                <ChevronRight className="h-4 w-4" />
            </Button>
        </div>
    );
};