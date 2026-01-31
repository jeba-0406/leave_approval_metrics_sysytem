import { useEffect } from "react";
import { useRouter } from "next/router";
import { getUserRole } from "./auth";

export const withAuth = (Component: any, allowedRole: string) => {
    return function Protected(props: any) {
        const router = useRouter();

        useEffect(() => {
            const role = getUserRole();

            if (!role || role !== allowedRole) {
                router.push("/login");
            }
        }, []);

        return <Component {...props} />;
    };
};
