import { useContext } from "react"
import {ActivityContext} from "../context/ContextActivity.tsx"


export const useActivity = () => {
    const {state, dispatch} = useContext(ActivityContext)
    return {
        state,
        dispatch
    }
}