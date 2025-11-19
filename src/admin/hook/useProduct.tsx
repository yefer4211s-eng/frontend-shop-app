import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getProductsByIdAction } from "../pages/actions/get-product-by-id.action"
import { createUpdateProductAction } from "../actions/create-update-product.action"
import type { Product } from "@/interface/product.interface";

export const useProduct = (id: string) => {

    const queryClient = useQueryClient();

    const query = useQuery({
        queryKey: ['product', { id }],
        queryFn: () => getProductsByIdAction(id),
        retry: false,
        staleTime: 1000 * 60 * 5,
    })

    const mutation = useMutation({
        mutationFn: createUpdateProductAction,
        onSuccess: (product: Product) => {
            // invalidar cache
            queryClient.invalidateQueries({ queryKey: ['products'] });
            queryClient.invalidateQueries({ queryKey: ['product', { id: product.id }] });

            //actuazlziar query data
            queryClient.setQueryData(['products', { id: product.id }], product)


        }


    })

    // const handleSubmitForm = async (productLike: Partial<Product>) => {
    //     console.log({ productLike })
    // }

    //TODO:mutation

    return { ...query, mutation }
}