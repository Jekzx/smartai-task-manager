import React from 'react';
import { Box, VStack, Text, useColorModeValue, Heading } from '@chakra-ui/react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onTaskUpdate, onTaskDelete }) => {
  const bgColor = useColorModeValue('white', 'gray.800');

  const groupedTasks = tasks.reduce((acc, task) => {
    const category = task.category || 'Uncategorized';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(task);
    return acc;
  }, {});

  const categoryOrder = ['Work', 'Personal', 'Shopping', 'Health', 'Education', 'Uncategorized'];

  const sortedCategories = Object.keys(groupedTasks).sort((a, b) => {
    const indexA = categoryOrder.indexOf(a);
    const indexB = categoryOrder.indexOf(b);
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;
    return indexA - indexB;
  });

  return (
    <Box
      w="100%"
      bg={bgColor}
      borderRadius="lg"
      p={6}
      boxShadow="sm"
      minH="300px"
    >
      <VStack spacing={8} align="stretch">
        {tasks.length === 0 ? (
          <Text color="gray.500" textAlign="center" pt={10}>
            No tasks yet. Add your first task!
          </Text>
        ) : (
          sortedCategories.map((category) => (
            <Box key={category}>
              <Heading
                as="h3"
                size="md"
                mb={4}
                textTransform="capitalize"
                color="gray.600"
                borderBottom="2px solid"
                borderColor="gray.200"
                pb={2}
              >
                {category}
              </Heading>
              <VStack spacing={4} align="stretch">
                {groupedTasks[category].map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onUpdate={onTaskUpdate}
                    onDelete={onTaskDelete}
                  />
                ))}
              </VStack>
            </Box>
          ))
        )}
      </VStack>
    </Box>
  );
};

export default TaskList;
