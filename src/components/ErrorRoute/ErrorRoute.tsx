import {Box, Button, Center, Flex, Group, Image, Paper, Text} from "@mantine/core";
import { useNavigate } from "react-router-dom";
export function ErrorRoute() {
    const navigate = useNavigate();
    return <>
        <Center w={'100%'} h={'100%'} mt={72}>
            <Paper>
                <Box m={32}>
                    <Group mb={12}>
                        <Text size={34} fw={700} lh={1.3} w={508}>Упс! Такой страницы не существует</Text>
                        <Button onClick={() => navigate('/')}>На главную</Button>
                    </Group>
                    <Text size={18} lh={1}>Давайте перейдём к началу.</Text>
                </Box>
                <Image m={32} w={640} h={336} radius={12} src={'https://media1.tenor.com/m/baBulgRz6XkAAAAd/sad-cat.gif'}/>
            </Paper>
        </Center>
    </>
}