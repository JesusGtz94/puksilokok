import { useMutation } from "@tanstack/react-query"
import { createCategory } from "./categoriesApi"
import { queryClient } from "@/queryClient"
import { Category } from "./types"

export const useCreateCategory = (props?: {onSuccess?: () => void, onError?: () => void}) => {
    return useMutation({
        mutationFn: (cat: Omit<Category, "id" | "nameLower">) => createCategory(cat),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["categories"]})
            props?.onSuccess?.()
        },
        onError: () => props?.onError?.()
    })
}