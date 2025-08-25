import { Avatar, Box, Flex, Text } from "@chakra-ui/react";

interface ProfileProps {
    showProfileData?: boolean
}

export default function Profile({showProfileData = true}: ProfileProps) {
    return (
        <>
            <Flex align={"center"} >
                { showProfileData &&  (
                    <Box mr="4" textAlign={"right"}>
                        <Text>João Breno</Text>
                        <Text color={"gray.300"} fontSize={"small"}>brenojoao2222@gmail.com</Text>
                    </Box>
                )}
                <Avatar size="md" name="João Breno" src="https://github.com/j-breno.png"/>
            </Flex>
        </>
    )
}