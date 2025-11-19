//import { Button } from "@/components/ui/button";
import { useParams } from "react-router";
//import { useAuthStore } from "@/auth/store/auth.store";


export const ProductPage = () => {

    const { idSlug } = useParams();

    return (
        <div className="flex items-center justify-center h-40 text-3xl font-bold text-slate-800">
            ProductPage: {idSlug};

        </div>

    )
}
