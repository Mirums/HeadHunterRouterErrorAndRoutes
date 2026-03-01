import {Tabs} from "@mantine/core";
import { useLocation, useNavigate} from "react-router-dom";
import {useEffect} from "react";

export function TabsMoscowAndPetersburg() {
    const location = useLocation();
    const navigate = useNavigate()
    const activeTab = location.pathname.split('/').pop();
    useEffect(() => {
        if (location.pathname === '/vacancies') {
            navigate('/vacancies/moscow', {replace: true})
        }
    }, []);
    return <>
        <Tabs value={activeTab}>
            <Tabs.List>
                <Tabs.Tab value='moscow' onClick={() => navigate('/vacancies/moscow')}>Москва</Tabs.Tab>
                <Tabs.Tab value='petersburg' onClick={() => navigate('/vacancies/petersburg')}>Санкт-Петербург</Tabs.Tab>
            </Tabs.List>
        </Tabs>
    </>
}