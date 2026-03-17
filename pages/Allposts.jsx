import React, { useEffect, useState } from 'react'
import databaseService from '../src/appWrite/databaseService'
import { Container, PostCard } from '../src/components'

function Allposts() {
    const [posts, setPosts] = useState([]);
    useEffect(() => {
        databaseService.getPosts([]).then((posts) => {
            if (posts) {
                setPosts(posts.documents);
            }
        })
    }, [])
    return (
        <div className='width-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                    {
                        posts.map((post) => {
                            return (
                                <div key={post.$id} className='py-2 w-1/4'>
                                    <PostCard post = { post } />
                                </div>
                            )
                        })
                    }
                </div>
            </Container>
        </div>
   )
}

export default Allposts