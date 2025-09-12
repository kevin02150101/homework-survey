document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Normal distribution curve generation function
    function generateNormalDistributionData(mean, stdDev, points, maxPercentage) {
        const data = [];
        const step = (6 * stdDev) / (points - 1);
        
        for (let i = 0; i < points; i++) {
            const x = mean - 3 * stdDev + i * step;
            // Calculate normal distribution probability density
            const y = (1 / (stdDev * Math.sqrt(2 * Math.PI))) * 
                      Math.exp(-0.5 * Math.pow((x - mean) / stdDev, 2));
            data.push(y);
        }
        
        // Find maximum value and scale
        const maxY = Math.max(...data);
        const scaledData = data.map(y => (y / maxY) * maxPercentage);
        
        return scaledData;
    }
    
    // Generate normal distribution curve labels (x-axis values)
    function generateDistributionLabels(mean, stdDev, points) {
        const labels = [];
        const step = (6 * stdDev) / (points - 1);
        
        for (let i = 0; i < points; i++) {
            const x = mean - 3 * stdDev + i * step;
            labels.push(x.toFixed(1));
        }
        
        return labels;
    }

    // Set up universal chart styles
    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    font: {
                        size: 14
                    }
                }
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return context.dataset.label + ': ' + context.parsed.y + '%';
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Percentage (%)'
                }
            },
            x: {
                title: {
                    display: true,
                    text: 'Hours/Minutes'
                }
            }
        }
    };
    
    // Color settings
    const backgroundColor = 'rgba(54, 162, 235, 0.7)';
    const borderColor = 'rgba(54, 162, 235, 1)';
    
    // Homework Time Statistical Analysis
    const homeworkData = [
        { category: 'Less than 1 hour', value: 0.5, percentage: 17.4 },
        { category: '1-2 hours', value: 1.5, percentage: 65.2 },
        { category: '3-4 hours', value: 3.5, percentage: 13.0 },
        { category: '4+ hours', value: 4.5, percentage: 4.4 }
    ];
    
    // Calculate statistics for homework time
    const homeworkStats = calculateStatistics(homeworkData);
    
    // Homework Time Chart
    const homeworkCtx = document.getElementById('homeworkChart').getContext('2d');
    
    const points = 50; // Curve smoothness
    const maxHomeworkPercentage = 70; // Set a better maximum value for scaling the curve
    
    // Generate normal distribution data points
    const homeworkCurveData = generateNormalDistributionData(
        homeworkStats.mean, 
        homeworkStats.stdDev, 
        points, 
        maxHomeworkPercentage
    );
    
    // Generate x-axis labels
    const homeworkCurveLabels = generateDistributionLabels(
        homeworkStats.mean, 
        homeworkStats.stdDev, 
        points
    );
    
    // Create chart
    new Chart(homeworkCtx, {
        type: 'line',
        data: {
            labels: homeworkCurveLabels,
            datasets: [
                {
                    label: 'Homework Time Distribution',
                    data: homeworkCurveData,
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        font: {
                            size: 14
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y + '%';
                        }
                    }
                },
                title: {
                    display: true,
                    text: [
                        'Mean: ' + homeworkStats.mean.toFixed(2) + ' hours',
                        'Median: ' + homeworkStats.median.toFixed(2) + ' hours',
                        'Mode: 1-2 hours',
                        'Standard Deviation: ' + homeworkStats.stdDev.toFixed(2) + ' hours',
                        'Skewness: ' + homeworkStats.skewness.toFixed(2) + ' (' + homeworkStats.distributionType + ')'
                    ],
                    font: {
                        size: 12
                    },
                    padding: 10
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Percentage (%)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Hours'
                    }
                }
            }
        }
    });
    
    // Social Media Time Statistical Analysis
    const socialMediaData = [
        { category: 'Less than 1 hour', value: 0.5, percentage: 21.7 },
        { category: '1-2 hours', value: 1.5, percentage: 34.8 },
        { category: '3-4 hours', value: 3.5, percentage: 30.4 },
        { category: 'Other', value: 5, percentage: 13.0 }
    ];
    
    // Calculate statistics for social media time
    const socialMediaStats = calculateStatistics(socialMediaData);
    
    // Social Media Time Chart
    const socialMediaCtx = document.getElementById('socialMediaChart').getContext('2d');
    
    const maxSocialMediaPercentage = 70; // Set a better maximum value for scaling the curve
    
    // Generate normal distribution data points
    const socialMediaCurveData = generateNormalDistributionData(
        socialMediaStats.mean, 
        socialMediaStats.stdDev, 
        points, 
        maxSocialMediaPercentage
    );
    
    // Generate x-axis labels
    const socialMediaCurveLabels = generateDistributionLabels(
        socialMediaStats.mean, 
        socialMediaStats.stdDev, 
        points
    );
    
    // Create chart
    new Chart(socialMediaCtx, {
        type: 'line',
        data: {
            labels: socialMediaCurveLabels,
            datasets: [
                {
                    label: 'Social Media Time Distribution',
                    data: socialMediaCurveData,
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        font: {
                            size: 14
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y + '%';
                        }
                    }
                },
                title: {
                    display: true,
                    text: [
                        'Mean: ' + socialMediaStats.mean.toFixed(2) + ' hours',
                        'Median: ' + socialMediaStats.median.toFixed(2) + ' hours',
                        'Mode: 1-2 hours',
                        'Standard Deviation: ' + socialMediaStats.stdDev.toFixed(2) + ' hours',
                        'Skewness: ' + socialMediaStats.skewness.toFixed(2) + ' (' + socialMediaStats.distributionType + ')'
                    ],
                    font: {
                        size: 12
                    },
                    padding: 10
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Percentage (%)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Hours'
                    }
                }
            }
        }
    });
    
    // Multitasking Categories
    const multitaskingData = [
        { category: 'Never', value: 0, percentage: 13.0 },
        { category: 'Rarely', value: 1, percentage: 34.8 },
        { category: 'Sometimes', value: 2, percentage: 43.5 },
        { category: 'Always', value: 3, percentage: 8.7 }
    ];
    
    // Calculate statistics for multitasking
    const multitaskingStats = calculateStatistics(multitaskingData);
    
    // Multitasking Habits Chart
    const multitaskingCtx = document.getElementById('multitaskingChart').getContext('2d');
    
    const maxMultitaskingPercentage = 70; // Set a better maximum value for scaling the curve
    
    // Generate normal distribution data points
    const multitaskingCurveData = generateNormalDistributionData(
        multitaskingStats.mean, 
        multitaskingStats.stdDev, 
        points, 
        maxMultitaskingPercentage
    );
    
    // Generate x-axis labels
    const multitaskingCurveLabels = generateDistributionLabels(
        multitaskingStats.mean, 
        multitaskingStats.stdDev, 
        points
    );
    
    // Create chart
    new Chart(multitaskingCtx, {
        type: 'line',
        data: {
            labels: multitaskingCurveLabels,
            datasets: [
                {
                    label: 'Social Media During Homework Distribution',
                    data: multitaskingCurveData,
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        font: {
                            size: 14
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y + '%';
                        }
                    }
                },
                title: {
                    display: true,
                    text: [
                        'Mean: ' + multitaskingStats.mean.toFixed(2) + ' (0=Never, 3=Always)',
                        'Median: ' + multitaskingStats.median.toFixed(2),
                        'Mode: Sometimes',
                        'Standard Deviation: ' + multitaskingStats.stdDev.toFixed(2),
                        'Skewness: ' + multitaskingStats.skewness.toFixed(2) + ' (' + multitaskingStats.distributionType + ')'
                    ],
                    font: {
                        size: 12
                    },
                    padding: 10
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Percentage (%)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Frequency'
                    }
                }
            }
        }
    });
    
    // Procrastination Data
    const procrastinationData = [
        { category: '0-15 minutes', value: 7.5, percentage: 26.1 },
        { category: '16-30 minutes', value: 23, percentage: 39.1 },
        { category: '31-60 minutes', value: 45, percentage: 21.7 },
        { category: '60+ minutes', value: 75, percentage: 13.0 }
    ];
    
    // Calculate statistics for procrastination
    const procrastinationStats = calculateStatistics(procrastinationData);
    
    // Procrastination Trend Chart
    const procrastinationCtx = document.getElementById('procrastinationChart').getContext('2d');
    
    const maxProcrastinationPercentage = 70; // Set a better maximum value for scaling the curve
    
    // Generate normal distribution data points
    const procrastinationCurveData = generateNormalDistributionData(
        procrastinationStats.mean, 
        procrastinationStats.stdDev, 
        points, 
        maxProcrastinationPercentage
    );
    
    // Generate x-axis labels
    const procrastinationCurveLabels = generateDistributionLabels(
        procrastinationStats.mean, 
        procrastinationStats.stdDev, 
        points
    );
    
    // Create chart
    new Chart(procrastinationCtx, {
        type: 'line',
        data: {
            labels: procrastinationCurveLabels,
            datasets: [
                {
                    label: 'Social Media Before Homework Distribution',
                    data: procrastinationCurveData,
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        font: {
                            size: 14
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y + '%';
                        }
                    }
                },
                title: {
                    display: true,
                    text: [
                        'Mean: ' + procrastinationStats.mean.toFixed(2) + ' minutes',
                        'Median: ' + procrastinationStats.median.toFixed(2) + ' minutes',
                        'Mode: 16-30 minutes',
                        'Standard Deviation: ' + procrastinationStats.stdDev.toFixed(2) + ' minutes',
                        'Skewness: ' + procrastinationStats.skewness.toFixed(2) + ' (' + procrastinationStats.distributionType + ')'
                    ],
                    font: {
                        size: 12
                    },
                    padding: 10
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Percentage (%)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Minutes'
                    }
                }
            }
        }
    });

    // Window scroll listener (show animation on scroll)
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.card, .chart-wrapper');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Initial setup to hide elements
    document.querySelectorAll('.card, .chart-wrapper').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Listen for scroll events
    window.addEventListener('scroll', animateOnScroll);
    
    // Initial call to scroll animation
    animateOnScroll();
});

// Function to calculate mean, median, standard deviation, and skewness
function calculateStatistics(data) {
    // Calculate weighted values for mean and standard deviation
    let totalWeightedValue = 0;
    let totalPercentage = 0;
    
    // Calculate mean
    data.forEach(item => {
        totalWeightedValue += item.value * item.percentage;
        totalPercentage += item.percentage;
    });
    
    const mean = totalWeightedValue / totalPercentage;
    
    // Calculate standard deviation
    let sumSquaredDiffs = 0;
    
    data.forEach(item => {
        const diff = item.value - mean;
        sumSquaredDiffs += (diff * diff) * item.percentage;
    });
    
    const variance = sumSquaredDiffs / totalPercentage;
    const stdDev = Math.sqrt(variance);
    
    // Calculate skewness
    let sumCubedDiffs = 0;
    
    data.forEach(item => {
        const diff = item.value - mean;
        sumCubedDiffs += (diff * diff * diff) * item.percentage;
    });
    
    const skewness = sumCubedDiffs / (totalPercentage * Math.pow(stdDev, 3));
    
    // Calculate median (using cumulative percentages)
    let cumulativePercentage = 0;
    let median = 0;
    
    // Sort data by value
    const sortedData = [...data].sort((a, b) => a.value - b.value);
    
    // Find the value where the cumulative percentage crosses 50%
    for (let i = 0; i < sortedData.length; i++) {
        cumulativePercentage += sortedData[i].percentage;
        if (cumulativePercentage >= 50) {
            // Linear interpolation for more accurate median
            if (i > 0) {
                const prevCumulative = cumulativePercentage - sortedData[i].percentage;
                const proportion = (50 - prevCumulative) / (cumulativePercentage - prevCumulative);
                median = sortedData[i-1].value + proportion * (sortedData[i].value - sortedData[i-1].value);
            } else {
                median = sortedData[i].value;
            }
            break;
        }
    }
    
    // Determine distribution type based on skewness with improved thresholds
    let distributionType = 'Normal Distribution';
    if (skewness > 1.0) {
        distributionType = 'Right-skewed Distribution';
    } else if (skewness < -1.0) {
        distributionType = 'Left-skewed Distribution';
    } else if (Math.abs(skewness) > 0.5) {
        distributionType = skewness > 0 ? 'Moderately Right-skewed' : 'Moderately Left-skewed';
    }
    
    return {
        mean: mean,
        median: median,
        stdDev: stdDev,
        skewness: skewness,
        distributionType: distributionType
    };
}
